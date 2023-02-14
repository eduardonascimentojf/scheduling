import { randomUUID } from 'crypto';

export interface SchedulingProps {
  texto: string;
  date: Date;
  patientId: string;
  doctorId: string;
}

export class Scheduling {
  private _id: string;
  private props: SchedulingProps;

  constructor(props: SchedulingProps) {
    this._id = randomUUID();
    this.props = {
      ...props,
    };
  }

  public get id() {
    return this._id;
  }
  public get texto() {
    return this.props.texto;
  }
  public set texto(value: string) {
    this.props.texto = value;
  }
  public get date() {
    return this.props.date;
  }
  public set date(value: Date) {
    this.date = value;
  }
  public get patientId() {
    return this.props.patientId;
  }
  public set patientId(value: string) {
    this.props.patientId = value;
  }
  public get doctorId() {
    return this.props.doctorId;
  }
  public set doctorId(value: string) {
    this.props.doctorId = value;
  }
}
