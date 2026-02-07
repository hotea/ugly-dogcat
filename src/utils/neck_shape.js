function randomFromInterval(min, max) {
  return Math.random() * (max - min) + min;
}

function cubicBezier(P0, P1, P2, P3, t) {
  var x = (1 - t) ** 3 * P0[0] + 3 * (1 - t) ** 2 * t * P1[0] + 3 * (1 - t) * t ** 2 * P2[0] + t ** 3 * P3[0];
  var y = (1 - t) ** 3 * P0[1] + 3 * (1 - t) ** 2 * t * P1[1] + 3 * (1 - t) * t ** 2 * P2[1] + t ** 3 * P3[1];
  return [x, y];
}

// Generate neck connecting head to body
export function generateNeck(headBottomY, bodyTopY, neckWidth) {
  let neck = [];

  // Neck width varies
  let topWidth = neckWidth * randomFromInterval(0.4, 0.6);
  let bottomWidth = neckWidth * randomFromInterval(0.5, 0.8);

  // Left side going down
  for (let t = 0; t <= 1; t += 0.1) {
    let point = cubicBezier(
      [-topWidth, headBottomY],
      [-topWidth * 1.1, headBottomY + (bodyTopY - headBottomY) * 0.3],
      [-bottomWidth * 1.1, headBottomY + (bodyTopY - headBottomY) * 0.7],
      [-bottomWidth, bodyTopY],
      t
    );
    neck.push(point);
  }

  // Bottom (connects to body)
  neck.push([-bottomWidth, bodyTopY]);
  neck.push([bottomWidth, bodyTopY]);

  // Right side going up
  for (let t = 0; t <= 1; t += 0.1) {
    let point = cubicBezier(
      [bottomWidth, bodyTopY],
      [bottomWidth * 1.1, headBottomY + (bodyTopY - headBottomY) * 0.7],
      [topWidth * 1.1, headBottomY + (bodyTopY - headBottomY) * 0.3],
      [topWidth, headBottomY],
      t
    );
    neck.push(point);
  }

  // Top (connects to head)
  neck.push([topWidth, headBottomY]);
  neck.push([-topWidth, headBottomY]);

  return neck;
}
