const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    expect(userController.getUsers()).toContain(user);
  });

test('remove user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });

test('verifica usuario que no esta en la lista',() =>
{
  let user = new User(1235, "joselo", "joselo@generation.org");

  const exists = userController.users.some(u => u.id === user.id);

  expect(exists).toBe(false);

})