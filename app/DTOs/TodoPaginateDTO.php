<?php

namespace App\DTOs;

class TodoPaginateDTO
{
	public array $filters = [];
	public array $sorting = [];

	function __construct(
		public ?int $currentPage,
		public ?int $pageItensCount,
	) {
	}

	public function addFilter(string $name, int|string|array|float|null $value): void
	{
		$this->filters[$name] = $value;
	}

	public function addSorting(string $sorting): void
	{
		$this->sorting = json_decode($sorting, true);
	}
}
