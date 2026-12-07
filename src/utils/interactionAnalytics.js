const interactionTypes = ['call', 'text', 'video'];

export function countInteractionsByType(interactions) {
  const counts = { call: 0, text: 0, video: 0 };

  for (const interaction of interactions) {
    const type = interaction.type?.toLowerCase();
    if (interactionTypes.includes(type)) counts[type] += 1;
  }

  return counts;
}
