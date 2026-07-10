var express = require('express');
var router = express.Router();
var QRCode = require('qrcode');

/* GET home page. text クエリがあれば結果も一緒に描画する。 */
router.get('/', function(req, res, next) {
  var text = (req.query.text || '').toString();
  res.render('index', { title: 'QR Studio', text: text });
});

/* GET /qr?text=... : テキストを QR コード化して image/png を返す API。
   download=1 が付いていれば添付ファイルとしてダウンロードさせる。 */
router.get('/qr', function(req, res, next) {
  var text = (req.query.text || '').toString();
  if (!text) {
    res.status(400)
      .type('text/plain; charset=utf-8')
      .send('text クエリパラメータが必要です (例: /qr?text=hello)');
    return;
  }

  QRCode.toBuffer(text, {
    type: 'png',
    errorCorrectionLevel: 'M',
    margin: 2,
    width: 512
  }, function(err, buffer) {
    if (err) {
      next(err);
      return;
    }
    if (req.query.download) {
      res.set('Content-Disposition', 'attachment; filename="qrcode.png"');
    }
    res.type('png').send(buffer);
  });
});

module.exports = router;
