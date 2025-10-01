/**
 * Registry system for managing different types of functionalities
 * Supports registration of components and actions by type
 */

class Registry {
  constructor() {
    this.items = new Map();
  }

  /**
   * Register an item with a specific type
   * @param {string} type - The type of functionality (e.g., 'HEADER_ACTION')
   * @param {string} id - Unique identifier for the item
   * @param {Object} config - Configuration object for the item
   */
  register(type, id, config) {
    if (!this.items.has(type)) {
      this.items.set(type, new Map());
    }

    this.items.get(type).set(id, config);
  }

  /**
   * Get all items of a specific type
   * @param {string} type - The type to retrieve
   * @returns {Array} Array of registered items
   */
  getByType(type) {
    const typeItems = this.items.get(type);
    if (!typeItems) {
      return [];
    }

    return Array.from(typeItems.entries()).map(([id, config]) => ({
      id,
      ...config,
    }));
  }

  /**
   * Get a specific item by type and id
   * @param {string} type - The type of the item
   * @param {string} id - The id of the item
   * @returns {Object|null} The item configuration or null if not found
   */
  get(type, id) {
    const typeItems = this.items.get(type);
    if (!typeItems) {
      return null;
    }

    const config = typeItems.get(id);
    return config ? { id, ...config } : null;
  }

  /**
   * Unregister an item
   * @param {string} type - The type of the item
   * @param {string} id - The id of the item
   */
  unregister(type, id) {
    const typeItems = this.items.get(type);
    if (typeItems) {
      typeItems.delete(id);
    }
  }

  /**
   * Check if an item is registered
   * @param {string} type - The type of the item
   * @param {string} id - The id of the item
   * @returns {boolean} True if the item is registered
   */
  has(type, id) {
    const typeItems = this.items.get(type);
    return typeItems ? typeItems.has(id) : false;
  }

  /**
   * Get all registered types
   * @returns {Array} Array of all registered types
   */
  getTypes() {
    return Array.from(this.items.keys());
  }
}

// Create and export a singleton instance
const registry = new Registry();

export default registry;
