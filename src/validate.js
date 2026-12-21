function validateStudent(body) {
  const errors = [];
  const { name, email, phone, department, year } = body || {};

  if (!name || name.trim().length < 2) errors.push('name must be at least 2 characters');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('valid email is required');
  if (!phone || !/^[0-9]{10}$/.test(String(phone))) errors.push('phone must be 10 digits');
  if (!department || !department.trim()) errors.push('department is required');
  if (!Number.isInteger(Number(year)) || year < 1 || year > 4) errors.push('year must be between 1 and 4');

  return errors;
}

module.exports = { validateStudent };
