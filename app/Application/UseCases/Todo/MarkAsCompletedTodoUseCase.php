<?php

namespace App\Application\UseCases\Todo;

use App\Models\Todo;

class MarkAsCompletedTodoUseCase
{
    public function execute(int $id, bool $completed): Todo
    {
        $todo = Todo::findOrFail($id);

        $todo->update(['completed' => $completed]);
        $todo->refresh();

        return $todo;
    }
}
