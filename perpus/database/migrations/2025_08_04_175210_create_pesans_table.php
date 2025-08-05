<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('pesan', function (Blueprint $table) {
    $table->id(); $table->foreignId('penerima_id')->constrained('users');    $table->foreignId('pengirim_id')->constrained('users');    $table->string('judul_pesan', 50);
    $table->text('isi_pesan');
    $table->string('status', 50)->nullable();    $table->string('tanggal_kirim', 50)->nullable();
    $table->timestamps();
});

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pesans');
    }
};
