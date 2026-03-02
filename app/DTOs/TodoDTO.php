<?php

namespace App\DTOs;

class TodoDTO
{
    public function __construct(
        public ?string $title = '',
        public ?bool $completed = false,
    ) {}

}

