<?php

namespace Tests\Feature;

use App\Models\Todo;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TodoApiTest extends TestCase
{
    use RefreshDatabase;

    private function auth(): User
    {
        return User::factory()->create();
    }

    public function test_can_create_todo_via_api(): void
    {
        $user = $this->auth();
        $payload = ['title' => 'Minha primeira tarefa'];

        $response = $this->actingAs($user)
            ->postJson('/api/todos', $payload);

        $response->assertStatus(201)
            ->assertJsonFragment(['title' => 'Minha primeira tarefa'])
            ->assertJsonStructure(['id', 'title', 'created_at', 'updated_at']);

        $this->assertDatabaseHas('todos', [
            'title' => 'Minha primeira tarefa',
            'completed' => false,
        ]);
    }

    public function test_can_list_todos_via_api(): void
    {
        $user = $this->auth();
        Todo::factory()->count(3)->create();

        $response = $this->actingAs($user)
            ->getJson('/api/todos');

        $response->assertOk()
            ->assertJsonStructure([
                'data' => [
                    '*' => ['id', 'title', 'completed', 'created_at', 'updated_at'],
                ],
                'current_page',
                'per_page',
                'total',
            ])
            ->assertJsonPath('current_page', 1)
            ->assertJsonCount(3, 'data');
    }

    public function test_can_list_todos_with_pagination_via_api(): void
    {
        $user = $this->auth();
        Todo::factory()->count(5)->create();

        $response = $this->actingAs($user)
            ->getJson('/api/todos?page=1&count=2');

        $response->assertOk()
            ->assertJsonPath('current_page', 1)
            ->assertJsonPath('per_page', 2)
            ->assertJsonPath('total', 5)
            ->assertJsonCount(2, 'data');
    }

    public function test_can_list_todos_filtered_by_completed_false_via_api(): void
    {
        $user = $this->auth();
        Todo::factory()->count(2)->create(['completed' => true]);
        Todo::factory()->count(3)->create(['completed' => false]);

        $response = $this->actingAs($user)
            ->getJson('/api/todos?completed=0');

        $response->assertOk()
            ->assertJsonCount(3, 'data');
        foreach ($response->json('data') as $item) {
            $this->assertFalse($item['completed']);
        }
    }

    public function test_can_list_todos_filtered_by_completed_true_via_api(): void
    {
        $user = $this->auth();
        Todo::factory()->count(2)->create(['completed' => false]);
        Todo::factory()->count(3)->create(['completed' => true]);

        $response = $this->actingAs($user)
            ->getJson('/api/todos?completed=1');

        $response->assertOk()
            ->assertJsonCount(3, 'data');
        foreach ($response->json('data') as $item) {
            $this->assertTrue($item['completed']);
        }
    }

    public function test_can_show_todo_via_api(): void
    {
        $user = $this->auth();
        $todo = Todo::factory()->create([
            'title' => 'Tarefa para exibir',
            'completed' => true,
        ]);

        $response = $this->actingAs($user)
            ->getJson("/api/todos/{$todo->id}");

        $response->assertOk()
            ->assertJsonPath('id', $todo->id)
            ->assertJsonPath('title', 'Tarefa para exibir')
            ->assertJsonPath('completed', true)
            ->assertJsonStructure(['id', 'title', 'completed', 'created_at', 'updated_at']);
    }

    public function test_can_update_todo_via_api(): void
    {
        $user = $this->auth();
        $todo = Todo::factory()->create([
            'title' => 'Título antigo',
            'completed' => false,
        ]);

        $response = $this->actingAs($user)
            ->putJson("/api/todos/{$todo->id}", ['title' => 'Título atualizado']);

        $response->assertOk()
            ->assertJsonPath('id', $todo->id)
            ->assertJsonPath('title', 'Título atualizado')
            ->assertJsonPath('completed', false);

        $this->assertDatabaseHas('todos', [
            'id' => $todo->id,
            'title' => 'Título atualizado',
        ]);
    }

    public function test_can_mark_todo_completed_via_api(): void
    {
        $user = $this->auth();
        $todo = Todo::factory()->create([
            'title' => 'Tarefa pendente',
            'completed' => false,
        ]);

        $response = $this->actingAs($user)
            ->putJson("/api/todos/{$todo->id}/completed", ['completed' => true]);

        $response->assertOk()
            ->assertJsonPath('id', $todo->id)
            ->assertJsonPath('completed', true);

        $this->assertDatabaseHas('todos', [
            'id' => $todo->id,
            'completed' => true,
        ]);
    }

    public function test_can_mark_todo_incomplete_via_api(): void
    {
        $user = $this->auth();
        $todo = Todo::factory()->create([
            'title' => 'Tarefa concluída',
            'completed' => true,
        ]);

        $response = $this->actingAs($user)
            ->putJson("/api/todos/{$todo->id}/completed", ['completed' => false]);

        $response->assertOk()
            ->assertJsonPath('completed', false);
    }

    public function test_can_delete_todo_via_api(): void
    {
        $user = $this->auth();
        $todo = Todo::factory()->create(['title' => 'Tarefa a remover']);

        $response = $this->actingAs($user)
            ->deleteJson("/api/todos/{$todo->id}");

        $response->assertOk()
            ->assertJson(['deleted' => true]);

        $this->assertDatabaseMissing('todos', ['id' => $todo->id]);
    }

    public function test_create_todo_unauthorized_returns_401(): void
    {
        $response = $this->postJson('/api/todos', ['title' => 'Qualquer título']);

        $response->assertStatus(401);
    }

    public function test_list_todos_unauthorized_returns_401(): void
    {
        $response = $this->getJson('/api/todos');

        $response->assertStatus(401);
    }

    public function test_show_todo_unauthorized_returns_401(): void
    {
        $todo = Todo::factory()->create();
        $response = $this->getJson("/api/todos/{$todo->id}");

        $response->assertStatus(401);
    }

    public function test_create_todo_without_title_returns_422(): void
    {
        $user = $this->auth();

        $response = $this->actingAs($user)
            ->postJson('/api/todos', []);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['title']);
    }

    public function test_create_todo_duplicate_title_returns_422(): void
    {
        $user = $this->auth();
        Todo::factory()->create(['title' => 'Título único']);

        $response = $this->actingAs($user)
            ->postJson('/api/todos', ['title' => 'Título único']);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['title']);
    }

    public function test_show_todo_not_found_returns_404(): void
    {
        $user = $this->auth();

        $response = $this->actingAs($user)
            ->getJson('/api/todos/99999');

        $response->assertStatus(404);
    }

    public function test_update_todo_not_found_returns_404(): void
    {
        $user = $this->auth();

        $response = $this->actingAs($user)
            ->putJson('/api/todos/99999', ['title' => 'Novo título']);

        $response->assertStatus(404);
    }

    public function test_update_todo_duplicate_title_returns_422(): void
    {
        $user = $this->auth();
        Todo::factory()->create(['title' => 'Outro título']);
        $todo = Todo::factory()->create(['title' => 'Meu título']);

        $response = $this->actingAs($user)
            ->putJson("/api/todos/{$todo->id}", ['title' => 'Outro título']);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['title']);
    }

    public function test_update_todo_without_title_returns_422(): void
    {
        $user = $this->auth();
        $todo = Todo::factory()->create(['title' => 'Existente']);

        $response = $this->actingAs($user)
            ->putJson("/api/todos/{$todo->id}", []);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['title']);
    }

    public function test_mark_completed_without_payload_returns_422(): void
    {
        $user = $this->auth();
        $todo = Todo::factory()->create();

        $response = $this->actingAs($user)
            ->putJson("/api/todos/{$todo->id}/completed", []);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['completed']);
    }

    public function test_mark_completed_todo_not_found_returns_404(): void
    {
        $user = $this->auth();

        $response = $this->actingAs($user)
            ->putJson('/api/todos/99999/completed', ['completed' => true]);

        $response->assertStatus(404);
    }

    public function test_delete_todo_not_found_returns_404(): void
    {
        $user = $this->auth();

        $response = $this->actingAs($user)
            ->deleteJson('/api/todos/99999');

        $response->assertStatus(404);
    }

    public function test_delete_todo_unauthorized_returns_401(): void
    {
        $todo = Todo::factory()->create();

        $response = $this->deleteJson("/api/todos/{$todo->id}");

        $response->assertStatus(401);
    }
}
