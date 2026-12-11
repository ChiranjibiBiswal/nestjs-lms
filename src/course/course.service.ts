import { ConflictException, Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto.js';
import { UpdateCourseDto } from './dto/update-course.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { Course } from './schemas/course.schema.js';
import { Model } from 'mongoose';

@Injectable()
export class CourseService {

  constructor(@InjectModel(Course.name) private courseModel: Model<Course>) { }

  async create(createCourseDto: CreateCourseDto) {

    try {

      return await this.courseModel.create({
        name: createCourseDto.name,
        description: createCourseDto.description,
        level: createCourseDto.level,
        price: createCourseDto.price
      });

    } catch (err: unknown) {

      const e = err as { code?: number };

      const duplicateKeyErrorCode = 11000; // MongoDB duplicate key error code
      if (e.code === duplicateKeyErrorCode) {
        throw new ConflictException("Course with given details already present.");
      }

      throw err;

    }

  }

  findAll() {
    return `This action returns all course`;
  }

  async findOne(id: string) {
    return await this.courseModel.findById(id);
  }

  update(id: number, updateCourseDto: UpdateCourseDto) {
    return `This action updates a #${id} course`;
  }

  remove(id: number) {
    return `This action removes a #${id} course`;
  }
}
