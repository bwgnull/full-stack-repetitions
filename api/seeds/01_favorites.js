/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('favorites').del()
  await knex('favorites').insert([
    {id: 1, title: 'Brightburn', main_character: 'Jackson Dunn', year_released: '2019'},
    {id: 2, title: 'Minecraft Movie', main_character: 'Jack Black', year_released: '2025'},
    {id: 3, title: 'X-Men: Days OF Future Past', main_character: 'Hugh Jackman', year_released: '2014' },
  ]);
};


  // table.increments('id').primary().notNullable();
  //       table.string('title').notNullable();
  //       table.string('main_character').notNullable();
  //       table.string('year_released').notNullable