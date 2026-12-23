const fs = require('fs'), path = require('path'), zl = require('zip-lib'), yazl = require('yazl');
function mk(entries, out) { return new Promise(res => { const z = new yazl.ZipFile();
  for (const [n, data, mode] of entries) z.addBuffer(Buffer.from(data), n, { mode });
  z.outputStream.pipe(fs.createWriteStream(out)).on('close', res); z.end(); }); }
(async () => {
  console.log('zip-lib', require('zip-lib/package.json').version, process.version);
  fs.mkdirSync('/tmp/w'); fs.writeFileSync('/tmp/w/secret.txt', 'canary-4821\n');
  for (const [nome, ordem] of [['control a->. then b->a/..', [['a', '.'], ['b', 'a/..']]], ['reversed b->a/.. then a->.', [['b', 'a/..'], ['a', '.']]]]) {
    const dir = `/tmp/w/out-${ordem[0][0]}`;
    await mk(ordem.map(([n, t]) => [n, t, 0o120777]), '/tmp/w/e.zip');
    try { await zl.extract('/tmp/w/e.zip', dir, { safeSymlinksOnly: true });
      console.log(nome, '-> ACCEPTED; b resolves to', fs.realpathSync(`${dir}/b`), '| read:', fs.readFileSync(`${dir}/b/secret.txt`, 'utf8').trim());
    } catch (e) { console.log(nome, '-> refused:', e.name); }
  }
  await mk([['b/write.txt', 'x', 0o100644]], '/tmp/w/f.zip');
  try { await zl.extract('/tmp/w/f.zip', '/tmp/w/out-b'); console.log('write through b: went through', fs.existsSync('/tmp/w/write.txt')); }
  catch (e) { console.log('write through b: refused', e.name); }
})();
