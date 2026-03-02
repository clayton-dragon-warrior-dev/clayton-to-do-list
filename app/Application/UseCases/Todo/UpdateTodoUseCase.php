<?php

namespace App\Application\UseCases\Todo;

use App\DTOs\TodoDTO;
use App\Models\Todo;

class UpdateTodoUseCase
{
    public function execute(int $id, TodoDTO $dto): Todo
    {
        $todo = Todo::findOrFail($id);

        $todo->update([
            'title' => trim($dto->title),
            'completed' => (bool) ($dto->completed ?? false),
        ]);

        $todo->refresh();

        return $todo;
    }
}
