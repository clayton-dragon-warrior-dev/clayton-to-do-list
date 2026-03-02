<?php

namespace App\Application\UseCases\Todo;

use App\DTOs\TodoDTO;
use App\Models\Todo;

class CreateTodoUseCase
{
    public function execute(TodoDTO $dto)
    {
        $todo = Todo::create([
            'title' => trim($dto->title),
        ]);

        return $todo;
    }
}
