export class InMemoryMemberRepository {
  constructor() {
    this.members = new Map();
  }

  addMember(member) {
    this.members.set(member.memberId, member);
  }

  getMemberById(id) {
    return this.members.get(id);
  }
}