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
       Schema::create('buku', function (Blueprint $table) {
    $table->id();
    $table->string('judul_buku', 125); $table->foreignId('kategori_id')->constrained('kategori');    $table->foreignId('penerbit_id')->constrained('penerbit');
    $table->string('pengarang', 125)->nullable();   $table->string('tahun_terbit', 125)->nullable();
    $table->string('isbn', 50)->nullable();    $table->string('i_buku_baik', 125)->nullable(); $table->string('i_buku_rusak', 125)->nullable();
    $table->timestamps();
});

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bukus');
    }
};
