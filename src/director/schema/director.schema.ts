import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Movie } from 'src/movie/schema/movie.schema';

@Schema({
  timestamps: true,
})
export class Director extends Document {
  @Prop()
  name: string;

  @Prop()
  dob: Date;

  @Prop()
  nationality: string;

  @Prop({
    type: [
      {
        type: Types.ObjectId,
        ref: 'Movie',
      },
    ],
  })
  movies: Movie[];
}

export const DirectorSchema = SchemaFactory.createForClass(Director);
