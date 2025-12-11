const{test,expect} = require('@playwright/test')

test("My firts test",async function({page}){
  expect(100).toBe(100);
})
test("2nd test",async function({page}){
  expect('abc').toBe('ab');
})
test.only("3rd test",async function({page}){
  expect("Karthik").toContain("Karthik");
})