<?php

namespace App\Application\UseCases\Todo;

use App\DTOs\TodoPaginateDTO;
use App\Models\Todo;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class ListTodosUseCase
{
    public function execute(TodoPaginateDTO $dto): LengthAwarePaginator
    {
        $query = Todo::query()->orderByDesc('created_at');

        if (($completed = $dto->filters['completed'] ?? null) !== null) {
            $query->where('completed', $completed);
        }

        $perPage = $dto->pageItensCount ?? 15;
        $page = $dto->currentPage ?? 1;

        return $query->paginate((int) $perPage, ['*'], 'page', (int) $page);
    }
}
