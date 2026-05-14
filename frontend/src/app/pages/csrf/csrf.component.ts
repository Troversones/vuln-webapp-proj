import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeblockComponent } from '../../shared/codeblock/codeblock.component';

@Component({
  selector: 'app-csrf',
  imports: [RouterLink, CodeblockComponent],
  templateUrl: './csrf.component.html',
  styleUrl: './csrf.component.scss'
})
export class CsrfComponent {
  csrfAttackCode = `<!doctype html>
<html lang="hu">
  <head>
    <meta charset="utf-8">
    <title>CSRF attack demo</title>
  </head>
  <body>
    <h1>CSRF attack demo</h1>

    <form action="http://localhost:3000/api/user/1/update" method="POST">
      <input type="hidden" name="username" value="alice">
      <input type="hidden" name="email" value="csrf-modified@example.com">
      <input
        type="hidden"
        name="bio"
        value="Ezt a profilt egy kulso CSRF HTML form modositotta."
      >

      <button type="submit">Nyeremeny atvetele</button>
    </form>
  </body>
</html>`;

  protectedBackendCode = `// Vedekezesi otletek:
// - CSRF token minden allapotmodosito formhoz
// - SameSite cookie beallitas
// - Origin / Referer ellenorzes
// - JSON-only API es szigoru Content-Type kezeles`;
}
