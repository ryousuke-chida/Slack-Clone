import { data } from "react-router-dom";
import api from "../../lib/api";
import  { WorkspaceUser } from "./workspace-user.entity";

export const workspaceUserRepository = {
  async create(workspaceId: string, userIds: string[]): Promise<WorkspaceUser[]> {
    const result = await api.post(`/workspace-users/${workspaceId}`, { userIds, });

    return result.data.workspaseUsers.map(
      (workspaceUser: WorkspaceUser) => new WorkspaceUser(workspaceUser)
    );
  },
}
