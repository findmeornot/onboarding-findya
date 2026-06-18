import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { describe, beforeEach, it, expect, jest } from 'bun:test';
import { NotesService } from './notes.service';
import { Note } from './entities/note.entity';

describe('NotesService', () => {
  let service: NotesService;
  let noteRepository: Repository<Note>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotesService,
        {
          provide: getRepositoryToken(Note),
          useValue: {
            findAndCount: jest.fn().mockResolvedValue([[], 0]),
            create: jest.fn((dto: Partial<Note>) => dto),
            save: jest.fn((entity: Partial<Note>) =>
              Promise.resolve({ id: 1, ...entity }),
            ),
            findOne: jest.fn(),
            find: jest.fn(),
            preload: jest.fn(),
          },
        },
        { provide: EventEmitter2, useValue: { emit: jest.fn() } },
      ],
    }).compile();

    service = module.get<NotesService>(NotesService);
    noteRepository = module.get<Repository<Note>>(getRepositoryToken(Note));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a note', async () => {
      const dto = { title: 'Test Note', content: 'Some content' };

      const result = await service.create(dto);

      expect(noteRepository.create).toHaveBeenCalledWith(dto);
      expect(noteRepository.save).toHaveBeenCalled();
      expect(result).toMatchObject(dto);
    });

    it('should create a note without content', async () => {
      const dto = { title: 'Title Only' };

      const result = await service.create(dto);

      expect(result).toMatchObject(dto);
    });
  });

  describe('update', () => {
    it('should update a note', async () => {
      const note = { id: 1, title: 'old', content: 'old content' } as Note;
      (noteRepository.preload as jest.Mock).mockResolvedValue(note);

      await service.update(1, { title: 'new', content: 'new content' });

      expect(noteRepository.save).toHaveBeenCalled();
    });

    it('should throw NotFoundException for missing note', async () => {
      (noteRepository.preload as jest.Mock).mockResolvedValue(null);

      await expect(service.update(999, { title: 'x' })).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('findAllPaginated', () => {
    it('should default to createdAt DESC ordering', async () => {
      await service.findAllPaginated(1, 10);
      expect(noteRepository.findAndCount).toHaveBeenCalledWith(
        expect.objectContaining({ order: { createdAt: 'DESC' } }),
      );
    });
  });
});
