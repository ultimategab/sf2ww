export function drawCross(context, camera, position, color) {
  context.beginPath();
  context.strokeStyle = color;
  context.moveTo(Math.floor(position.x - camera.position.x) - 12,  Math.floor(position.y - camera.position.y) - 0.5);
  context.lineTo(Math.floor(position.x - camera.position.x) + 12,  Math.floor(position.y - camera.position.y) - 0.5);
  context.moveTo(Math.floor(position.x - camera.position.x) + 0.5, Math.floor(position.y - camera.position.y) - 12 );
  context.lineTo(Math.floor(position.x - camera.position.x) + 0.5, Math.floor(position.y - camera.position.y) + 12 );
  context.stroke();
}

export function drawBox(context, camera, position, direction, dimensions, color) {
  if (!Array.isArray(dimensions)) return;
  const [x = 0, y = 0, width = 0, height = 0] = dimensions;

  context.beginPath();
  context.strokeStyle = color;
  context.fillStyle   = color + '00';

  context.fillRect(
    Math.floor(position.x + (x * direction) - camera.position.x) + 0.5,
    Math.floor(position.y +  y              - camera.position.y) + 0.5,
    width * direction,
    height,
  );
  context.rect(
    Math.floor(position.x + (x * direction) - camera.position.x) + 0.5,
    Math.floor(position.y +  y              - camera.position.y) + 0.5,
    width * direction,
    height
  );
  context.stroke();
}
