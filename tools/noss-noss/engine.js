'use strict';
// Loads the pure engine out of the game file (between the ENGINE markers), so that the robot and the
// tests play exactly the shipped rules.
const fs = require('node:fs');
const path = require('node:path');
const FILE = process.env.GAME_FILE || path.join(__dirname, '..', '..', 'games', 'noss-noss', 'index.html');

function load(file = FILE) {
  const src = fs.readFileSync(file, 'utf8');
  // the text table comes first: what a lender answers is made of it
  // then the late chapters, which the page keeps as text until it needs them
  const part = (from, to) => src.includes(from) ? src.slice(src.indexOf(from), src.indexOf(to)) : '';
  const code = src.slice(src.indexOf('var TXT = {'), src.indexOf('/* ENGINE END */')) + '\n' + part('/* LATE ENGINE START */', '/* LATE ENGINE END */');
  const names = ['prtBusy', 'prtCalc', 'CFG', 'TYPES', 'DISTRICTS', 'EV', 'hashRng', 'newGame', 'apply', 'step', 'legal', 'isLegal', 'estimate',
    'allowed', 'need', 'regulars', 'room', 'stockOf', 'menu', 'spotType', 'refPrice', 'lotPrice', 'refillLots', 'predict', 'slotDemand', 'regulars', 'startDay', 'goal', 'topLoss', 'queueAt', 'regularsMax', 'priceWord', 'replyPreview', 'adPreview', 'dayMargin', 'openWarn', 'milkTonight', 'cupCost', 'forecast', 'sizes', 'covered', 'worth', 'SHOPS', 'SHOP', 'streetClients', 'shopDemand', 'fridgeWorth', 'shopWeek', 'RECIPES', 'WK', 'wkNo', 'wkChoices', 'wkCost', 'runWeek', 'wkDelta', 'recipeDelta', 'calm', 'account', 'defaultQty', 'shopNeed', 'shopNeedFor', 'shopCharge', 'needAfter', 'owed', 'askAnswer', 'askWords', 'askNeed', 'has', 'canAsk', 'upOpen', 'maxPrice', 'rivalDue', 'fallOpen', 'waiting', 'itemsOf', 'TXT', 'RAM', 'FOOD', 'RAM_VALUES', 'ramCalc', 'ramTry', 'ramWeekCharge', 'EMP', 'EMP_VALUES', 'empTry', 'empCalc', 'empNeed', 'empLates', 'empRange', 'empEffect', 'empEvent', 'CHN', 'CHN_VALUES', 'chnTry', 'chnSaid', 'chnRange', 'chnGoal', 'chnSums', 'PRT', 'PRT_VALUES', 'prtTry', 'prtParts', 'prtCafe', 'prtGoal', 'prtValues', 'CHN_MOMENTS', 'CHN_GUESTS', 'chnDayGuests', 'prtCalc', 'prtRange', 'prtFloor', 'prtLoanLeft', 'prtCanPay', 'BNK', 'BNK_VALUES', 'bnkStart', 'bnkCalc', 'bnkRange', 'bnkDry', 'bnkOffer', 'bnkFloor', 'bnkKeep', 'bnkSky', 'bnkExt', 'bnkAhead', 'bnkDue', 'bnkHelp', 'bnkReady', 'bnkFixCost', 'bnkSales', 'bnkCanPay', 'chnBase', 'ramWeekCharge', 'bnkApport', 'bnkPrice', 'bnkNeed', 'bnkWaitLoan', 'bnkSmall', 'shareFloor', 'shareDue', 'sharePart', 'TWO', 'TWO_VALUES', 'twoStart', 'twoCalc', 'twoRange', 'twoSpotPlan', 'twoDry', 'twoNeed', 'twoOpening', 'twoAhead', 'twoCrowd', 'twoBand','twoBid','twoWaitGain','twoWaitLevel','twoPart','twoDown','twoLevel', 'TWO_LEVELS', 'twoWearCost', 'twoTireCost', 'twoResale', 'twoSpots', 'twoSame', 'twoMgrPay', 'twoWayOf', 'twoOfferOpen', 'twoPrice', 'twoBuyExtra', 'twoCanLend', 'twoReady', 'twoCanResume', 'twoWon', 'twoDue'];
  return new Function(code + '\nreturn {' + names.map(n => n + ':typeof ' + n + " === 'undefined' ? null : " + n).join(',') + '};')();
}
module.exports = { load, FILE };
