export class EntityList {
  entities = [];

  constructor(isPaused) {
    this.isPaused = isPaused;
  }

  add(EntityClass, ...args) {
    const entity = new EntityClass(...args, this.remove.bind(this));
    this.entities.push(entity);

    return entity;
  }

  remove(entity) {
    const index = this.entities.indexOf(entity);

    if (index < 0) return;

    this.entities.splice(index, 1);
  }

  update(time, context, camera) {
    for (const entity of [...this.entities]) {
      if (this.isPaused?.(entity, time)) continue;
      entity.update(time, context, camera);
    }
  }

  draw(context, camera) {
    for (const entity of this.entities) entity.draw(context, camera);
  }
}
