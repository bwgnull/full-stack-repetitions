/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('favorites').del()
  await knex('favorites').insert([
    {id: 1, title: 'X-men: Days of Futures Past', main_character: "Hugh Jackman", year_released: 2014},
    {id: 2, title: 'X-men: Days of Futures Past', main_character: "Hugh Jackman", year_released: 2014},
    {id: 3, title: 'X-men: Days of Futures Past', main_character: "Hugh Jackman", year_released: 2014}
  ]);
};
