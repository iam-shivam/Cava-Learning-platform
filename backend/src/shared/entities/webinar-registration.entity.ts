import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { User } from './user.entity';
import { Webinar } from './webinar.entity';

@Entity('webinar_registrations')
@Unique(['webinarId', 'userId'])
export class WebinarRegistration {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'webinar_id' })
  webinarId: string;

  @ManyToOne(() => Webinar, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'webinar_id' })
  webinar: Webinar;

  @Column({ name: 'user_id' })
  userId: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @CreateDateColumn({ name: 'registered_at' })
  registeredAt: Date;

  @Column({ default: false })
  attended: boolean;
}
