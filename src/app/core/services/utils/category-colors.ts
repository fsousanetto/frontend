export const getCategoryColor = (category: any, type: 'income' | 'expense'): string => {
    if (category.color) {
        return category.color
    };
    
    return type === 'income' ? '#1e9e6a' : '#e74c3c';
};

export const getCategoryBackgroundColor = (category: any, type: 'income' | 'expense'): string => {
    const color = getCategoryColor(category, type);
    return color + '33';
  };