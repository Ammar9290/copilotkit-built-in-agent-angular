/**
 * Authentication — "When sign-in state changes after bootstrap, update the
 * runtime connection through the CopilotKit service" (verbatim body in `apply`).
 * https://docs.copilotkit.ai/angular/auth
 *
 * ADDED: the page never defines the session (`readSessionToken()`,
 * `sessionToken`). The demo starts signed out, and "Sign in" sets the
 * Showcase's own `demo-token-123` (the page's `DEMO_AUTH_HEADERS`). The chat
 * talks to the runtime that runs the page's `onRequest` hook
 * (frontend/backend/auth.ts, served under /auth on 8450).
 */
import { Component, DestroyRef, inject, signal } from "@angular/core";
import { CopilotChat, CopilotKit } from "@copilotkit/angular";

@Component({
  selector: "app-auth-chat",
  imports: [CopilotChat],
  host: { class: "flex h-full flex-col" },
  template: `
    <div class="flex items-center gap-3 border-b border-slate-200 px-4 py-2 text-sm">
      @if (sessionToken()) {
        <span data-testid="auth-state">Signed in</span>
        <button type="button" class="rounded-md border border-slate-300 px-2.5 py-1" (click)="signOut()">Sign out</button>
      } @else {
        <span data-testid="auth-state">Signed out</span>
        <button type="button" class="rounded-md border border-slate-300 px-2.5 py-1" (click)="signIn()">Sign in</button>
      }
    </div>
    <div class="min-h-0 flex-1"><copilot-chat /></div>
  `,
})
export class AuthChatComponent {
  private readonly copilotKit = inject(CopilotKit);
  protected readonly sessionToken = signal<string | null>(null); // ADDED: the page's session

  constructor() {
    const previous = this.copilotKit.runtimeUrl();
    // CHANGED: the runtime with the page's onRequest hook (harness port 8450, doc: 8200)
    this.copilotKit.updateRuntime({ runtimeUrl: "http://localhost:8450/auth/api/copilotkit" });
    this.apply();
    inject(DestroyRef).onDestroy(() =>
      this.copilotKit.updateRuntime({ runtimeUrl: previous, headers: {} }),
    );
  }

  protected signIn(): void {
    this.sessionToken.set("demo-token-123"); // ADDED: the Showcase's DEMO_AUTH_HEADERS token
    this.apply();
  }

  protected signOut(): void {
    this.sessionToken.set(null);
    this.apply();
  }

  private apply(): void {
    const copilotKit = this.copilotKit;
    const sessionToken = this.sessionToken();
    // --- verbatim from the page ---
    copilotKit.updateRuntime({
      headers: sessionToken
        ? { Authorization: `Bearer ${sessionToken}` }
        : {},
    });
    // --- end verbatim ---
  }
}
