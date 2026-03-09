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
        Schema::create('hire_purchases', function (Blueprint $table) {
            $table->id();
            $table->foreignId('sale_id')->constrained()->onDelete('cascade');
            $table->decimal('down_payment', 12, 2);
            $table->decimal('interest_rate', 5, 2)->default(0);
            $table->integer('total_installments');
            $table->decimal('installment_amount', 12, 2);
            $table->decimal('total_hp_amount', 12, 2);
            $table->string('status')->default('active'); // active, completed, defaulted
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('hire_purchases');
    }
};
