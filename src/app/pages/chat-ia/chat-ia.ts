import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ChatService } from '../../services/chat.service';

interface Message {
  content: string;
  isUser: boolean;
  timestamp: Date;
}

@Component({
  selector: 'app-chat-ia',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './chat-ia.html',
  styleUrls: ['./chat-ia.css']
})
export class ChatIaComponent implements OnInit {
  messages: Message[] = [];
  userInput: string = '';
  isLoading: boolean = false;

  constructor(private chatService: ChatService) {}

  ngOnInit(): void {
    // Add welcome message
    this.messages.push({
      content: '¡Hola! Soy el asistente de soporte de LoriTalk. Puedo ayudarte con:\n\n' +
        '• Información sobre cómo usar la plataforma\n' +
        '• Guía para iniciar sesión y crear tu perfil\n' +
        '• Cómo participar en foros y eventos\n' +
        '• Preguntas frecuentes sobre la plataforma\n' +
        '• Ayuda con problemas técnicos básicos\n\n' +
        '¿En qué puedo ayudarte hoy?',
      isUser: false,
      timestamp: new Date()
    });
  }

  async sendMessage() {
    if (!this.userInput.trim()) return;

    // Add user message
    this.messages.push({
      content: this.userInput,
      isUser: true,
      timestamp: new Date()
    });

    const userMessage = this.userInput;
    this.userInput = ''; // Clear input
    this.isLoading = true;

    try {
      this.chatService.sendMessage(userMessage).subscribe({
        next: (response) => {
          this.messages.push({
            content: response.message,
            isUser: false,
            timestamp: new Date(response.timestamp)
          });
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error en la respuesta del chat:', error);
          this.messages.push({
            content: 'Lo siento, hubo un error al procesar tu mensaje.',
            isUser: false,
            timestamp: new Date()
          });
          this.isLoading = false;
        }
      });
    } catch (error) {
      console.error('Error al enviar mensaje:', error);
      this.messages.push({
        content: 'Lo siento, hubo un error al procesar tu mensaje.',
        isUser: false,
        timestamp: new Date()
      });
      this.isLoading = false;
    }
  }
}