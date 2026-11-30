/* BlockCraft Studio — Empacotador de JAR (ZIP store) no navegador.
   O JAR gerado contém as classes do motor + o projeto embutido. */
(function (global) {
  'use strict';

  const CRC_TABLE = (function () {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      table[n] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let crc = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) crc = CRC_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }

  function utf8(text) {
    return new TextEncoder().encode(text);
  }

  function base64ToBytes(base64) {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  function dosTime() {
    const d = new Date();
    const time = (d.getHours() << 11) | (d.getMinutes() << 5) | Math.floor(d.getSeconds() / 2);
    const date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    return { time: time, date: date };
  }

  function zip(files) {
    const encoder = new TextEncoder();
    const chunks = [];
    const central = [];
    let offset = 0;
    const stamp = dosTime();

    files.forEach(function (file) {
      const nameBytes = encoder.encode(file.name);
      const data = file.data;
      const crc = crc32(data);
      const local = new Uint8Array(30 + nameBytes.length);
      const view = new DataView(local.buffer);
      view.setUint32(0, 0x04034B50, true);
      view.setUint16(4, 20, true);
      view.setUint16(6, 0, true);
      view.setUint16(8, 0, true);
      view.setUint16(10, stamp.time, true);
      view.setUint16(12, stamp.date, true);
      view.setUint32(14, crc, true);
      view.setUint32(18, data.length, true);
      view.setUint32(22, data.length, true);
      view.setUint16(26, nameBytes.length, true);
      view.setUint16(28, 0, true);
      local.set(nameBytes, 30);
      chunks.push(local, data);

      const record = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(record.buffer);
      cv.setUint32(0, 0x02014B50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, stamp.time, true);
      cv.setUint16(14, stamp.date, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      record.set(nameBytes, 46);
      central.push(record);

      offset += local.length + data.length;
    });

    const centralSize = central.reduce(function (sum, item) { return sum + item.length; }, 0);
    const end = new Uint8Array(22);
    const ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054B50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob(chunks.concat(central, [end]), { type: 'application/java-archive' });
  }

  function slug(value) {
    return String(value || 'plugin')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '') || 'plugin';
  }

  function apiVersion(gameVersion) {
    const match = String(gameVersion || '1.20').match(/^(\d+)\.(\d+)/);
    return match ? match[1] + '.' + match[2] : '1.20';
  }

  function pluginYml(ast, gameVersion) {
    const name = slug(ast.name);
    const author = (ast.author || 'BlockCraft Studio').replace(/[:#\n]/g, ' ');
    return [
      'name: ' + name,
      'version: ' + (ast.version || '1.0.0'),
      'main: com.blockcraft.engine.BlockCraftEngine',
      'api-version: ' + apiVersion(gameVersion),
      'author: ' + author,
      'description: Plugin criado com BlockCraft Studio',
      'commands:',
      '  blockcraft:',
      '    description: Gerenciar plugins BlockCraft',
      '    usage: /blockcraft <reload|list|give>',
      '    permission: blockcraft.admin',
      '    aliases: [bcraft]',
      'permissions:',
      '  blockcraft.admin:',
      '    description: Permite usar /blockcraft',
      '    default: op',
      '  blockcraft.give:',
      '    description: Permite entregar itens criados',
      '    default: op',
      '',
    ].join('\n');
  }

  function buildJar(ast, gameVersion) {
    if (!global.BlockCraftEngineBytes) throw new Error('Motor não disponível para gerar o JAR.');
    const config = JSON.parse(JSON.stringify(ast));
    delete config.workspace;
    config.minecraftVersion = gameVersion || '1.20';

    const files = [
      { name: 'META-INF/MANIFEST.MF', data: utf8('Manifest-Version: 1.0\nMain-Class: com.blockcraft.engine.BlockCraftEngine\n\n') },
      { name: 'plugin.yml', data: utf8(pluginYml(ast, gameVersion)) },
      { name: 'blockcraft-embedded.json', data: utf8(JSON.stringify(config, null, 2)) },
    ];
    Object.keys(global.BlockCraftEngineBytes).forEach(function (path) {
      files.push({ name: path, data: base64ToBytes(global.BlockCraftEngineBytes[path]) });
    });
    return zip(files);
  }

  global.BlockCraftJar = { buildJar: buildJar };
})(window);
