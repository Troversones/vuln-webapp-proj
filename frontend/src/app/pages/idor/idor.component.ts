import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeblockComponent } from '../../shared/codeblock/codeblock.component';

@Component({
  selector: 'app-idor',
  imports: [RouterLink, CodeblockComponent],
  templateUrl: './idor.component.html',
  styleUrl: './idor.component.scss'
})
export class IdorComponent {
  vulnerableGetCode = `GET /api/user/1
GET /api/user/2
GET /api/user/3`;

  vulnerableUpdateCode = `POST /api/user/2/update
Content-Type: application/json

{
  "email": "modified@example.com",
  "bio": "This profile was changed through an IDOR demo."
}`;

  backendExampleCode = `@Get(':id')
findById(@Param('id') id: string) {
  return this.userService.findById(Number(id));
}

@Post(':id/update')
updateFromForm(@Param('id') id: string, @Body() body: any) {
  return this.userService.update(Number(id), body);
}`;

  saferBackendCode = `const currentUserId = request.user.id;
const requestedUserId = Number(id);

if (currentUserId !== requestedUserId) {
  throw new ForbiddenException();
}

return this.userService.update(requestedUserId, allowedFields);`;
}
