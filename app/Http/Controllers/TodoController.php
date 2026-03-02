<?php

namespace App\Http\Controllers;

use App\Application\UseCases\Todo\CreateTodoUseCase;
use App\Application\UseCases\Todo\DeleteTodoUseCase;
use App\Application\UseCases\Todo\GetTodoUseCase;
use App\Application\UseCases\Todo\ListTodosUseCase;
use App\Application\UseCases\Todo\MarkAsCompletedTodoUseCase;
use App\Application\UseCases\Todo\UpdateTodoUseCase;
use App\DTOs\TodoDTO;
use App\DTOs\TodoPaginateDTO;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class TodoController extends Controller
{
	public function query(Request $request, ListTodosUseCase $listTodosCase)
	{
		$params = $request->validate([
			'page' => ['integer'],
			'count' => ['integer'],
			'filter' => ['nullable'],
			'sorting' => ['nullable'],
			'completed' => ['nullable'],
		]);

		$paginateDTO = new TodoPaginateDTO(
			currentPage: $params['page'] ?? null,
			pageItensCount: $params['count'] ?? null,
		);

		if ($completed = ($params['completed'] ?? false)) {
			$paginateDTO->addFilter('completed', $completed);
		}

		return $listTodosCase->execute($paginateDTO);
	}

	public function getById($id, Request $request, GetTodoUseCase $case)
	{
		return $case->execute((int)$id);
	}

	public function store(Request $request, CreateTodoUseCase $case)
	{
		$data = $request->validate([
			'title' => [
				'required',
				Rule::unique('todos', 'title')
			],
		]);

		/** @var TodoDTO */
		$todoDTO = new TodoDTO(
			title: $data['title'],
		);

		return $case->execute($todoDTO);
	}

	public function markAsCompleted($id, Request $request, MarkAsCompletedTodoUseCase $case)
	{
		$data = $request->validate([
			'completed' => ['required', 'boolean'],
		]);

		return $case->execute((int)$id, (bool) $data['completed']);
	}

	public function update($id, Request $request, UpdateTodoUseCase $case)
	{
		$data = $request->validate([
			'title' => [
				'required',
				Rule::unique('todos', 'title')
					->ignore($id, 'id')
			],
		]);

		/** @var TodoDTO */
		$todoDTO = new TodoDTO(
			title: $data['title'],
		);

		return $case->execute((int)$id, $todoDTO);
	}

	public function destroy($id, Request $request, DeleteTodoUseCase $case)
	{
		return $case->execute((int)$id, $request->current_instance_id);
	}
}
