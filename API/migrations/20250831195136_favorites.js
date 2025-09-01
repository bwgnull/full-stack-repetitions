/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.createTable('favorites', table => {
        table.increments('id').primary().notNullable();
        table.string('title').notNullable();
        table.string('main_character').notNullable();
        table.bigInteger('year_released').notNullable
    });
    };

    /**
     * @param { import("knex").Knex } knex
     * @returns { Promise<void> }
     */
    exports.down = function (knex) {
    return knex.schema.dropTableIfExists('favorites')
    };
