import { HttpException, HttpStatus } from '@nestjs/common';

export function validatorDate(date: Date) {
  const d: Date = new Date(date);
  const dayOfWeek = d.getDay();
  const hourStart = 8;
  let hourEnd = 18;
  d.setSeconds(0);
  if (d <= new Date()) {
    throw new HttpException(
      'Data invalida: Data menor do que a atual',
      HttpStatus.FORBIDDEN,
    );
  }
  if (dayOfWeek === 0) {
    throw new HttpException('Dia de folga', HttpStatus.FORBIDDEN);
  }
  if (dayOfWeek === 6) {
    hourEnd = 12;
  }
  if (d.getHours() < hourStart || d.getHours() >= hourEnd) {
    throw new HttpException(
      'Fora do horario de atendimento',
      HttpStatus.FORBIDDEN,
    );
  }
  if (d.getMinutes() != 0 && d.getMinutes() != 30) {
    throw new HttpException(
      'As consultas são de meia em meia hora',
      HttpStatus.FORBIDDEN,
    );
  }
  return d;
}
