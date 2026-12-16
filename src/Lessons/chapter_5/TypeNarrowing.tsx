function describeValue(value: string | number | boolean): string {
  switch (typeof value) {
      case 'string':
          return value.toUpperCase();
          break;

      case "number": 
          return value.toFixed(2)
      
      default:
          return `Boolean ${value ? 'Yes' : 'No'}`;
  }
}