import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MemberService, Member } from '../../../services/member'; // <-- correcto

@Component({
  selector: 'app-member-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './member-list.html',
  styleUrls: ['./member-list.css']
})
export class MemberListComponent implements OnInit {
  private memberService: MemberService = inject(MemberService);
  public router: Router = inject(Router);

  members: Member[] = [];
  loading = false;
  error = '';

  ngOnInit(): void {
    this.loadMembers();
  }

  loadMembers() {
    this.loading = true;
    this.memberService.getAll().subscribe({
      next: (data) => {
        this.members = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar miembros', err);
        this.error = 'No se pudieron cargar los miembros.';
        this.loading = false;
      }
    });
  }

  editMember(id: number) {
    this.router.navigateByUrl(`/members/edit/${id}`);
  }

  deleteMember(id: number) {
    if (!confirm('¿Deseas eliminar este miembro?')) return;
    this.memberService.delete(id).subscribe({
      next: () => this.loadMembers(),
      error: (err) => {
        console.error('Error al eliminar miembro', err);
        this.error = 'No se pudo eliminar el miembro.';
      }
    });
  }
}
