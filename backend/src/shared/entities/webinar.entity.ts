import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('webinars')
export class Webinar {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ name: 'zoom_meeting_id', unique: true, nullable: true })
  zoomMeetingId: string;

  @Column({ name: 'zoom_join_url', nullable: true })
  zoomJoinUrl: string;

  @Column({ name: 'start_time' })
  startTime: Date;

  @Column({ type: 'int' })
  duration: number; // in minutes

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0.00 })
  price: number;

  @Column({ name: 'instructor_name' })
  instructorName: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
