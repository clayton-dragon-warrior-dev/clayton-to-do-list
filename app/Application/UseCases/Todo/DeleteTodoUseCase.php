<?php

namespace App\Application\UseCases\Todo;

use App\Models\Todo;

class DeleteTodoUseCase
{
    public function execute(int $id)
    {
        $todo = Todo::findOrFail($id);

        $todo->delete();

        return ['deleted' => true];
    }
}
