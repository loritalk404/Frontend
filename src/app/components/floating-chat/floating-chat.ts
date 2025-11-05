import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-floating-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="chat-widget" [class.chat-widget-open]="isOpen">
      <!-- Chat button -->
      <button class="chat-toggle" (click)="toggleChat()">
        <i class="fas fa-comments"></i>
        {{ isOpen ? 'Cerrar' : 'Ayuda' }}
      </button>

      <!-- Chat window -->
      <div class="chat-window" *ngIf="isOpen">
        <div class="chat-header">
          <span>Asistente LoriTalk</span>
          <button class="minimize-btn" (click)="toggleChat()">
            <i class="fas fa-minus"></i>
          </button>
        </div>
        
        <div class="messages-container">
          <div *ngFor="let message of messages" 
               [ngClass]="{'message': true, 'user-message': message.isUser, 'ai-message': !message.isUser}">
            <div class="message-content">{{ message.content }}</div>
            <div class="message-timestamp">{{ message.timestamp | date:'short' }}</div>
          </div>
        </div>

        <div class="input-container">
          <input type="text" 
                 [(ngModel)]="userInput" 
                 (keyup.enter)="sendMessage()"
                 placeholder="Escribe tu mensaje aquí..."
                 [disabled]="isLoading">
          <button (click)="sendMessage()" 
                  [disabled]="isLoading || !userInput.trim()">
            {{ isLoading ? '...' : 'Enviar' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .chat-widget {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 1000;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
    }

    .chat-toggle {
      background-color: #007bff;
      color: white;
      border: none;
      border-radius: 50%;
      width: 60px;
      height: 60px;
      cursor: pointer;
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.3s ease;
    }

    .chat-toggle:hover {
      transform: scale(1.1);
    }

    .chat-window {
      position: absolute;
      bottom: 70px;
      right: 0;
      width: 300px;
      height: 400px;
      background-color: white;
      border-radius: 10px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .chat-header {
      padding: 15px;
      background-color: #007bff;
      color: white;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .minimize-btn {
      background: none;
      border: none;
      color: white;
      cursor: pointer;
    }

    .messages-container {
      flex-grow: 1;
      overflow-y: auto;
      padding: 15px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .message {
      padding: 10px;
      border-radius: 10px;
      max-width: 80%;
      word-wrap: break-word;
    }

    .user-message {
      align-self: flex-end;
      background-color: #007bff;
      color: white;
    }

    .ai-message {
      align-self: flex-start;
      background-color: #f8f9fa;
      border: 1px solid #dee2e6;
    }

    .input-container {
      padding: 15px;
      border-top: 1px solid #dee2e6;
      display: flex;
      gap: 10px;
    }

    input {
      flex-grow: 1;
      padding: 8px;
      border: 1px solid #dee2e6;
      border-radius: 5px;
      outline: none;
    }

    button {
      padding: 8px 15px;
      background-color: #007bff;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    }

    button:disabled {
      background-color: #6c757d;
      cursor: not-allowed;
    }
  `]
})
export class FloatingChatComponent implements OnInit {
  isOpen = false;
  messages: any[] = [];
  userInput = '';
  isLoading = false;

  constructor(private chatService: ChatService) {}

  ngOnInit() {
    this.messages = [{
      content: '¡Hola! Soy el asistente de LoriTalk. ¿En qué puedo ayudarte?',
      isUser: false,
      timestamp: new Date()
    }];
  }

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  async sendMessage() {
    if (!this.userInput.trim()) return;

    const userMessage = this.userInput;
    this.messages.push({
      content: userMessage,
      isUser: true,
      timestamp: new Date()
    });
    
    this.userInput = '';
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
          console.error('Error:', error);
          this.messages.push({
            content: 'Lo siento, hubo un error al procesar tu mensaje.',
            isUser: false,
            timestamp: new Date()
          });
          this.isLoading = false;
        }
      });
    } catch (error) {
      console.error('Error:', error);
      this.isLoading = false;
    }
  }
}