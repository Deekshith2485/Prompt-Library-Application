import { Component } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { Router } from "@angular/router";

import { PromptService } from "../../services/prompt.service";

@Component({
  selector: "app-add-prompt",
  templateUrl: "./add-prompt.component.html",
  styleUrls: ["./add-prompt.component.css"]
})
export class AddPromptComponent {
  submitting = false;
  serverError = "";
  readonly promptForm;

  constructor(
    private readonly formBuilder: any,
    private readonly promptService: PromptService,
    private readonly router: any
  ) {
    this.promptForm = this.formBuilder.group({
      title: ["", [Validators.required, Validators.minLength(3)]],
      content: ["", [Validators.required, Validators.minLength(20)]],
      complexity: [1, [Validators.required, Validators.min(1), Validators.max(10)]]
    });
  }

  submit(): void {
    if (this.promptForm.invalid) {
      this.promptForm.markAllAsTouched();
      return;
    }
    this.submitting = true;
    this.serverError = "";

    this.promptService.createPrompt(this.promptForm.getRawValue() as any).subscribe({
      next: () => {
        this.submitting = false;
        this.router.navigateByUrl("/prompts");
      },
      error: () => {
        this.serverError = "Failed to create prompt.";
        this.submitting = false;
      }
    });
  }
}
