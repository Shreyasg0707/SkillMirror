import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import lottie from 'lottie-web';
import jsPDF from 'jspdf';
import Chart from 'chart.js/auto';
import * as faceapi from 'face-api.js';
import * as tf from '@tensorflow/tfjs'; // ✅ CRITICAL
import { TECHNICAL_POOL } from '../data/technical.pool';
import { HR_POOL } from '../data/hr.pool';
import { getRandomItems } from '../utils/random';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css']
})
export class ChatbotComponent implements OnInit, AfterViewInit {

  @ViewChild('lottieContainer') lottieContainer!: ElementRef;
  @ViewChild('videoPreview') videoPreview!: ElementRef<HTMLVideoElement>;
  @ViewChild('overlayCanvas') overlayCanvas!: ElementRef<HTMLCanvasElement>;

  showWelcomeScreen = true;
  categorySelected = false;
  category = '';
  questionIndex = 0;

  // ✅ NEW: dynamic questions
  questions: string[] = [];

  stream!: MediaStream;
  recognition!: any;
  isRecording = false;

  userTranscript = '';
  grammarEvaluation = '';
  correctedTranscript = '';

  currentEmotion = '😐 Calm';
  confidenceScoreLive = 70;
  behavior = 'Good';
  eyeContact = '👁️ Detecting...';
  faceDetected = false;

  audioContext!: AudioContext;
  analyser!: AnalyserNode;
  dataArray!: Uint8Array;

  ngOnInit() {
    setTimeout(() => this.showWelcomeScreen = false, 2500);
  }

  async ngAfterViewInit() {

    await tf.setBackend('webgl');
    await tf.ready();
    console.log('✅ TF Backend:', tf.getBackend());

    if (this.lottieContainer) {
      lottie.loadAnimation({
        container: this.lottieContainer.nativeElement,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: 'https://assets10.lottiefiles.com/packages/lf20_kyu7xb1v.json'
      });
    }

    await faceapi.nets.tinyFaceDetector.loadFromUri('/models');
    await faceapi.nets.faceExpressionNet.loadFromUri('/models');
    await faceapi.nets.faceLandmark68Net.loadFromUri('/models');

    console.log('✅ Face API Ready');
  }

  async selectCategory(cat: string) {
    this.category = cat;
    this.categorySelected = true;

    // ✅ RANDOM QUESTIONS (CORE CHANGE)
    if (cat === 'technical') {
      this.questions = getRandomItems(TECHNICAL_POOL, 15);
    } else {
      this.questions = getRandomItems(HR_POOL, 15);
    }

    this.stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true
    });

    const video = this.videoPreview.nativeElement;
    video.srcObject = this.stream;
    video.muted = true;

    await new Promise(resolve => {
      video.onloadedmetadata = () => resolve(true);
    });

    await video.play();

    this.startTracking();
  }

  startTracking() {

    this.audioContext = new AudioContext();
    const source = this.audioContext.createMediaStreamSource(this.stream);

    this.analyser = this.audioContext.createAnalyser();
    this.analyser.fftSize = 256;

    source.connect(this.analyser);

    const video = this.videoPreview.nativeElement;
    const canvas = this.overlayCanvas.nativeElement;
    const ctx = canvas.getContext('2d');

    const detect = async () => {

      if (video.readyState !== 4 || video.videoWidth === 0) {
        requestAnimationFrame(detect);
        return;
      }

      const displaySize = {
        width: video.videoWidth,
        height: video.videoHeight
      };

      canvas.width = displaySize.width;
      canvas.height = displaySize.height;

      faceapi.matchDimensions(canvas, displaySize);

      const audioData = new Uint8Array(this.analyser.frequencyBinCount);
      this.analyser.getByteFrequencyData(audioData);
      this.dataArray = audioData;

      const avgVoice =
        audioData.reduce((a, b) => a + b, 0) / audioData.length;

      this.confidenceScoreLive =
        Math.max(70,
          Math.min(100,
            Math.round(this.confidenceScoreLive * 0.6 + avgVoice * 0.4)
          )
        );

      const detection = await faceapi
        .detectSingleFace(
          video,
          new faceapi.TinyFaceDetectorOptions({
            inputSize: 160,
            scoreThreshold: 0.2
          })
        )
        .withFaceLandmarks()
        .withFaceExpressions();

      ctx?.clearRect(0, 0, canvas.width, canvas.height);

      if (detection) {
        this.faceDetected = true;

        const resized = faceapi.resizeResults(detection, displaySize);
        faceapi.draw.drawDetections(canvas, resized);

        const exp = detection.expressions;

        if (exp.happy > 0.5) this.currentEmotion = '😊 Happy';
        else if (exp.neutral > 0.6) this.currentEmotion = '😐 Calm';
        else if (exp.surprised > 0.4) this.currentEmotion = '😮 Surprised';
        else this.currentEmotion = '😟 Nervous';

        const leftEye = detection.landmarks.getLeftEye();
        const rightEye = detection.landmarks.getRightEye();

        const eyeCenterX = (leftEye[0].x + rightEye[3].x) / 2;
        const videoCenterX = video.videoWidth / 2;

        const diff = Math.abs(eyeCenterX - videoCenterX);

        this.eyeContact =
          diff < 40 ? 'Good Eye Contact' : 'Looking Away';

      } else {
        this.faceDetected = false;
        this.currentEmotion = 'No Face';
        this.eyeContact = 'No Face';
      }

      if (this.confidenceScoreLive > 90 && this.eyeContact.includes('Good')) {
        this.behavior = 'Excellent';
      } else if (this.confidenceScoreLive > 75) {
        this.behavior = 'Very Good';
      } else {
        this.behavior = 'Good';
      }

      requestAnimationFrame(detect);
    };

    detect();
  }

  initSpeech() {
    const { webkitSpeechRecognition }: any = window;

    this.recognition = new webkitSpeechRecognition();
    this.recognition.lang = 'en-US';
    this.recognition.continuous = false;
    this.recognition.interimResults = false;

    this.recognition.onresult = async (e: any) => {
      const text = e.results[0][0].transcript;
      this.userTranscript = text;

      const res = await fetch('https://api.languagetool.org/v2/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `text=${encodeURIComponent(text)}&language=en-US`
      });

      const data = await res.json();

      const filteredMatches = data.matches.filter((m: any) => !m.rule.id.includes('UPPERCASE_SENTENCE_START'));

      if (filteredMatches.length === 0) {
        this.grammarEvaluation = 'No grammar mistakes';
        this.correctedTranscript = text;
      } else {
        this.grammarEvaluation = filteredMatches.map((m: any) => m.message).join(', ');
        let corrected = text;
        filteredMatches.forEach((m: any) => {
          if (m.replacements.length > 0) {
            corrected = corrected.replace(
              corrected.substr(m.offset, m.length),
              m.replacements[0].value
            );
          }
        });
        this.correctedTranscript = corrected;
      }
    };

    this.recognition.onend = () => {
      this.isRecording = false;
    };
  }

  startRecording() {
    this.initSpeech();
    this.recognition.start();
    this.isRecording = true;
  }

  stopRecording() {
    this.recognition.stop();
    this.isRecording = false;
  }

  calculateScore() {
    const grammarScore = this.grammarEvaluation.includes('No') ? 100 : 70;
    const confidenceScore = grammarScore === 100 ? 90 : 70;

    const finalScore = Math.round(
      confidenceScore * 0.7 + grammarScore * 0.3
    );

    return {
      confidenceScore,
      grammarScore,
      finalScore
    };
  }

  analyzeBehavior() {
    return this.behavior;
  }

  nextQuestion() {
    if (this.questionIndex < this.questions.length - 1) {
      if (this.isRecording) this.stopRecording();

      this.questionIndex++;
      this.userTranscript = '';
      this.grammarEvaluation = '';
      this.correctedTranscript = '';
    }
  }

  restart() {
    this.categorySelected = false;
  }

  generatePDF() {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text('SkillMirror Report', 10, 10);

    doc.setFontSize(12);
    doc.text(`Category: ${this.category}`, 10, 20);
    doc.text(`Question: ${this.questions[this.questionIndex]}`, 10, 30);

    doc.text(`User Transcript: ${this.userTranscript}`, 10, 40);
    doc.text(`Corrected Transcript: ${this.correctedTranscript}`, 10, 50);
    doc.text(`Grammar Evaluation: ${this.grammarEvaluation}`, 10, 60);

    const s = this.calculateScore();
    doc.text(`Confidence Score: ${s.confidenceScore}`, 10, 70);
    doc.text(`Grammar Score: ${s.grammarScore}`, 10, 80);
    doc.text(`Final Score: ${s.finalScore}`, 10, 90);

    doc.text(`Eye Contact: ${this.eyeContact}`, 10, 110);
    doc.text(`Behavior Analysis: ${this.behavior}`, 10, 120);

    const feedback = this.finalScoreMessage();
    const splitFeedback = doc.splitTextToSize(feedback, 180);
    doc.text('AI Feedback:', 10, 130);
    doc.text(splitFeedback, 10, 135);

    doc.save('SkillMirror_Report.pdf');
  }

  renderChart() {
    const s = this.calculateScore();

    new Chart('myChart', {
      type: 'bar',
      data: {
        labels: ['Grammar', 'Confidence', 'Final'],
        datasets: [{
          label: 'Score',
          data: [s.grammarScore, s.confidenceScore, s.finalScore]
        }]
      }
    });
  }

  finalScoreMessage() {
    const score = this.calculateScore().finalScore;
    if (!this.faceDetected) return "Please make sure your face is visible to the camera.";
    if (score > 90 && this.eyeContact.includes('Good')) return "Excellent! You are confident and articulate.";
    if (score > 75) return "Good job! Keep improving your clarity and eye contact.";
    return "You need to work on confidence and maintaining eye contact. Try to speak slowly and clearly.";
  }
}