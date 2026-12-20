interface RecordAccess {
  authorId: string;
  viewerId: string | undefined;
  isOwner: boolean;
}

export function canModifyRecord({ authorId, viewerId, isOwner }: RecordAccess): boolean {
  return isOwner || authorId === viewerId;
}
