<?php

namespace App\Policies\Admin;

use App\Models\Admin\Tournament;
use App\Models\User;

class TournamentPolicy
{
    public function before(User $user): ?bool
    {
        return $user->hasRole('root') ? true : null;
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, Tournament $tournament): bool
    {
        return $tournament->user_id === $user->id;
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, Tournament $tournament): bool
    {
        return $tournament->user_id === $user->id;
    }
}
