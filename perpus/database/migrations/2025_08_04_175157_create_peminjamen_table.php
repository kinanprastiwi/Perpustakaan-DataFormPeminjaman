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
        Schema::create('peminjaman', function (Blueprint $table) {
    $table->id();    $table->foreignId('user_id')->constrained('users'); $table->foreignId('buku_id')->constrained('buku');   $table->string('tanggal_peminjaman', 125);    $table->string('tanggal_pengembalian', 125);    $table->string('kondisi_buku_saat_dipinjam', 125)->nullable();    $table->string('kondisi_buku_saat_dikembalikan', 125)->nullable();
    $table->string('denda', 125)->nullable();
    $table->timestamps();
});

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('peminjamen');
    }
};
