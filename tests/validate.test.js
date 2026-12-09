const { checkOne, luauToPlain } = require('../api/validate-lua');

const check = (source) => checkOne({ name: 'Test', source });

describe('checkOne (Lua/Luau validation)', () => {
  test('accepts a valid script', () => {
    const r = check('local Players = game:GetService("Players")\nPlayers.PlayerAdded:Connect(function(p) print(p.Name) end)');
    expect(r.syntaxOk).toBe(true);
    expect(r.undefinedGlobals).toEqual([]);
  });

  test('reports a syntax error', () => {
    const r = check('local x = \nif then end');
    expect(r.syntaxOk).toBe(false);
    expect(r.error).toBeTruthy();
  });

  test('flags a cut-off file as truncated', () => {
    const r = check('local function f()\n  print("hi")\n');
    expect(r.syntaxOk).toBe(false);
    expect(r.truncated).toBe(true);
  });

  test('catches a mistyped global', () => {
    const r = check('local p = works:FindFirstChild("Part")');
    expect(r.syntaxOk).toBe(true);
    expect(r.undefinedGlobals).toContain('works');
  });
});

describe('luauToPlain', () => {
  test('is exported as a function', () => {
    expect(typeof luauToPlain).toBe('function');
  });
});
