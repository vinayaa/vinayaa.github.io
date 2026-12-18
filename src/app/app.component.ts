import { Component, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { EmailService } from './services/email.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  private readonly emailService = inject(EmailService);

  menuOpen = false;
  emailFormOpen = false;
  emailAddressVisible = false;
  emailSubmissionStatus: 'idle' | 'submitting' | 'success' | 'error' = 'idle';

  readonly skills = [
    'Django',
    'Flask',
    'Angular',
    'Docker',
    'VS Code',
    'Git',
  ];

  readonly projects = [
    {
      number: '01',
      title: 'Audio Player with loop settings for each track',
      category: 'PRODUCT DESIGN',
      description: 'Set Loop counter for each track and play them in a loop. This project is built using Django, Docker, PostgreSQL and deployed on Render.',
      video: 'assets/projects_videos/merged_3_withtitles.mp4',
      development_tools: ['AI-powered VS Code GitHub Copilot',],
      tags: ['Django', 'Docker', 'PostgreSQL', 'Render Deployment',],
      link:'https://djangoaudioplayerweb.onrender.com/',
    },
    {
      number: '02',
      title: 'Investment details notebook with due date reminder mails',
      category: 'PRODUCT DESIGN',
      description: 'Create,update investment details and receive due date reminders via email ,before maturity date of investment.',
      development_tools: ['AI-powered VS Code GitHub Copilot',],
      video: 'assets/projects_videos/investmentnotebookvideo.mp4',
      tags: ['Django', 'Docker', 'Redis','Celery', 'sqlite3',],
      link:'',// Runs on local server, code available on GitHub
    },
    {
      number: '03',
      title: 'GitHub portfolio website with project videos and email form',
      category: 'PRODUCT DESIGN',
      description: 'A clear, data-rich workspace designed to make everyday decisions feel simple.',
      development_tools: ['AI-powered VS Code GitHub Copilot'],
      video: 'assets/projects_videos/sample1.mp4',
      tags: ['Angular 17', 'Django REST', 'MongoDB','GitHub',],
      link:'https://vinayaa.github.io/',
    },
    {
      number: '04',
      title: 'Simply made Audio Player with loop settings for each track',
      category: 'PRODUCT DESIGN',
      description: 'Set Loop counter for each track and play them in a loop. This project is built using Angular, Docker,and deployed on Render.',
      development_tools: ['AI-powered VS Code GitHub Copilot'],
      video: 'assets/projects_videos/angularaudioplayer.mp4',
      tags: ['Angular', 'Docker', 'Render',],
      link:'https://angulardockeraudioplayerv1-0.onrender.com/',
    }
  ];

  readonly selfdevelopedprojects = [
    {
      number: '01',
      title: 'Valid email,password pattern check,Excel/Txt/Json to pdf conversion,Audio Player',
      category: 'PRODUCT DESIGN',
      description: 'Check valid email pattern, convert Excel/Txt/json to pdf and play audio files in a loop with loop counter settings.',
      video: 'assets/projects_videos/django_flask_angular_emailcheck.mp4',
      development_tools: ['Sublime Text',],
      tags: ['Django', 'Flask','Angular','Render & Netlify Deployment',],
      link:'https://angular-media-player.netlify.app/',
    },
    {
      number: '02',
      title: 'Multiple choice questions with answer validation and score calculation',
      category: 'PRODUCT DESIGN',
      description: 'Multiple choice questions with answer validation and score calculation.Download test questions in json format.',
      development_tools: ['Sublime Text',],
      video: 'assets/projects_videos/angulardjangomcq.mp4',
      tags: ['Django', 'Angular', 'sqlite3','PythonAnywhere & Netlify Deployment',],
      link:'https://angularmcq.netlify.app/public/home',
    },
    
  ];

  videoPageIndex = 0;

  get videoProjects(): typeof this.projects {
    return this.projects.filter((project) => project.video);
  }

  get showVideoSlider(): boolean {
    return this.videoProjects.length > 3;
  }

  get selfvideoProjects(): typeof this.selfdevelopedprojects {
    return this.selfdevelopedprojects.filter((project) => project.video);
  }

  get showselfVideoSlider(): boolean {
    return this.selfvideoProjects.length > 3;
  }


  get videoPages(): (typeof this.projects[number])[][] {
    const pages: (typeof this.projects[number])[][] = [];
    const videos = this.videoProjects;

    for (let index = 0; index < videos.length; index += 3) {
      pages.push(videos.slice(index, index + 3));
    }

    return pages;
  }

  showPreviousVideoPage(): void {
    this.videoPageIndex = Math.max(0, this.videoPageIndex - 1);
  }

  showNextVideoPage(): void {
    this.videoPageIndex = Math.min(this.videoPages.length - 1, this.videoPageIndex + 1);
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  showEmailForm(): void {
    this.emailFormOpen = true;
  }

  submitEmail(event: SubmitEvent, name: string, senderEmail: string, message: string): void {
    event.preventDefault();
    if (this.emailSubmissionStatus === 'submitting') {
      return;
    }

    this.emailSubmissionStatus = 'submitting';
    this.emailService.submitemailform({ name, email: senderEmail, message }).subscribe({
      next: (response) => {
        console.log(response,response.detail,response.successflag);
        this.emailSubmissionStatus = 'success';
      },
      error: () => {
        this.emailSubmissionStatus = 'error';
      }
    });
  }
}
