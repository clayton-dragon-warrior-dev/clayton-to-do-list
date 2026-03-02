<?php

namespace App\Application\UseCases\Todo;

use App\Models\Todo;

class GetTodoUseCase
{
    public function execute(int $id)
    {
        return Todo::findOrFail($id);
    }
}
