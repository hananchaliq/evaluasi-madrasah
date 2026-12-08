<?php

namespace Tests\Feature\Admin;

use App\Models\AuditLog;
use App\Models\Notification;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class NotificationsAndAuditLogsTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();
        $this->admin = User::factory()->create(['role' => 'admin']);
    }

    public function test_notifications_is_read_filter_mark_read_and_delete(): void
    {
        $unread = Notification::create([
            'type' => Notification::TYPE_EVALUATION_PERIOD_NEW,
            'title' => 'Notif Belum Dibaca',
            'message' => 'Pesan 1',
            'severity' => Notification::SEVERITY_INFO,
            'is_read' => false,
        ]);

        $read = Notification::create([
            'type' => Notification::TYPE_EVALUATION_DEADLINE,
            'title' => 'Notif Sudah Dibaca',
            'message' => 'Pesan 2',
            'severity' => Notification::SEVERITY_WARNING,
            'is_read' => true,
            'read_at' => now(),
        ]);

        // Filter is_read=1 returns ONLY read notification
        $this->actingAs($this->admin)
            ->get(route('admin.notifications.index', ['is_read' => '1']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Notifications/Index')
                ->has('notifications.data', 1)
                ->where('notifications.data.0.id', $read->id)
            );

        // Filter is_read=0 returns ONLY unread notification
        $this->actingAs($this->admin)
            ->get(route('admin.notifications.index', ['is_read' => '0']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Notifications/Index')
                ->has('notifications.data', 1)
                ->where('notifications.data.0.id', $unread->id)
            );

        // Mark single as read
        $this->actingAs($this->admin)
            ->patch(route('admin.notifications.read', $unread))
            ->assertRedirect();

        $this->assertTrue($unread->fresh()->is_read);

        // Mark all as read & delete
        $this->actingAs($this->admin)
            ->patch(route('admin.notifications.read-all'))
            ->assertRedirect();

        $this->actingAs($this->admin)
            ->delete(route('admin.notifications.destroy', $read))
            ->assertRedirect();

        $this->assertDatabaseMissing('notifications', ['id' => $read->id]);
    }

    public function test_audit_log_middleware_logs_successful_admin_mutations_with_proper_module_label(): void
    {
        $this->actingAs($this->admin)
            ->post(route('admin.tingkatans.store'), ['nama' => 'X'])
            ->assertRedirect(route('admin.tingkatans.index'));

        $this->assertDatabaseHas('audit_logs', [
            'user_id' => $this->admin->id,
            'action' => AuditLog::ACTION_CREATE,
            'activity' => 'Menambah data tingkatan',
        ]);

        // Failed validation redirect MUST NOT record a false create audit log
        $countBefore = AuditLog::count();
        $this->actingAs($this->admin)
            ->post(route('admin.tingkatans.store'), ['nama' => ''])
            ->assertSessionHasErrors('nama');

        $this->assertSame($countBefore, AuditLog::count());

        // Audit logs index supports date_to alone without date_from
        $this->actingAs($this->admin)
            ->get(route('admin.audit-logs.index', [
                'action' => AuditLog::ACTION_CREATE,
                'date_to' => now()->toDateString(),
            ]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/AuditLogs/Index')
                ->has('auditLogs.data', 1)
            );
    }
}
