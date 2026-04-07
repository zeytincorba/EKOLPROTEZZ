const { createHmac } = require('crypto');

exports.main = async (event, context) => {
  try {
    const { userId, sdkAppId, secretKey } = event;

    if (!userId || !sdkAppId || !secretKey) {
      return {
        code: 400,
        message: 'Missing required parameters: userId, sdkAppId, secretKey'
      };
    }

    const currTime = Math.floor(Date.now() / 1000);
    const expireTime = 86400 * 7; // 7 days
    const expire = currTime + expireTime;

    const sigDoc = {
      'TLS.ver': '2.0',
      'TLS.identifier': userId,
      'TLS.sdkappid': sdkAppId,
      'TLS.expire': expire,
      'TLS.time': currTime,
    };

    const sigStr = JSON.stringify(sigDoc);

    const hmac = createHmac('sha256', secretKey);
    hmac.update(sigStr);
    const sig = hmac.digest('base64');

    const userSig = Buffer.from(
      JSON.stringify({
        ...sigDoc,
        'TLS.sig': sig,
      })
    ).toString('base64');

    return {
      code: 200,
      data: {
        userSig,
        expireTime: expire
      }
    };

  } catch (error) {
    console.error('Error generating UserSig:', error);
    return {
      code: 500,
      message: 'Internal server error'
    };
  }
};