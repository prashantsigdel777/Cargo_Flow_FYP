<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('operator_profiles', function (Blueprint $table) {
            $table->id();

            $table->foreignId('user_id')
                ->unique()
                ->constrained('users')
                ->cascadeOnDelete();

            $table->string('company_name');

            $table->string('pan_number', 9)->unique();

            $table->string('company_address');

            $table->string('contact_number', 20);

            $table->string('pan_certificate');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('operator_profiles');
    }
};