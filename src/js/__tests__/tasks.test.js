import Team from "../task1";
import Error from "../task2";

test("Тестируем добавление", () => {
  const team = new Team();
  team.add("magician");
  team.add("vampire");

  expect([...team.members]).toEqual(["magician", "vampire"]);
});

test("Тестируем добавление с уже существующим членом", () => {
  const team = new Team();
  team.add("magician");
  team.add("vampire");
  expect(() => {
    team.add("magician");
  }).toThrow("Этот Персонаж уже существует!");
});

test("Тестируем метод addAll", () => {
  const team = new Team();
  team.addAll("vampire", "magician", "zombie");
  expect(team.toArray()).toEqual(["vampire", "magician", "zombie"]);
});

const errorRepo = new Error();

errorRepo.errors.set("404", "Not Found");
errorRepo.errors.set("414", "Request-URL Too Long");
errorRepo.errors.set("502", "Bad Gateway");

test("Тестируем транслэйт с кодом", () => {
  expect(errorRepo.translate("404")).toBe("Not Found");
});

test("Тестируем транслэйт без кода", () => {
  expect(errorRepo.translate("500")).toBe("unknown error");
});