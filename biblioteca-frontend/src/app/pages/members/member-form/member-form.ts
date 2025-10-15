import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MemberService, Member } from '../../../services/member';

@Component({
  selector: 'app-member-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './member-form.html',
  styleUrls: ['./member-form.css']
})
export class MemberFormComponent implements OnInit {
  private memberService = inject(MemberService);
  public router = inject(Router);
  private route = inject(ActivatedRoute);

  form = new FormGroup({
    fullName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.email]),
    phone: new FormControl(''),
    active: new FormControl(true)
  });

  submitting = false;
  error = '';
  memberId?: number;

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.memberId = +id;
      this.loadMember(this.memberId);
    }
  }

  loadMember(id: number) {
    this.memberService.getById(id).subscribe({
      next: (m) => {
        this.form.patchValue({
          fullName: m.fullName,
          email: m.email,
          phone: m.phone,
          active: m.active
        });
      },
      error: (err) => {
        console.error('Error al cargar miembro', err);
        this.error = 'No se pudo cargar el miembro.';
      }
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const dto: Member = {
      fullName: this.form.value.fullName!,
      email: this.form.value.email || undefined,
      phone: this.form.value.phone || undefined,
      active: this.form.value.active != null ? this.form.value.active : undefined
    };

    this.submitting = true;

    const request$ = this.memberId
      ? this.memberService.update(this.memberId, dto)
      : this.memberService.create(dto);

    request$.subscribe({
      next: () => {
        this.submitting = false;
        this.router.navigateByUrl('/members');
      },
      error: (err) => {
        console.error('Error al guardar miembro', err);
        this.error = err?.message ?? 'Ocurrió un error';
        this.submitting = false;
      }
    });
  }
}
