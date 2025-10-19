export async function getVideoDetails(videoId, userId) {
    return { id: videoId, title: 'Sample Video', description: 'Description here' };
}
export async function updateVideo(videoId, body, userId) {
    return { id: videoId, ...body };
}
export async function getComments(videoId, userId) {
    return [{ id: 'c1', text: 'Nice video!' }];
}
export async function addComment(videoId, body, userId) {
    return { id: 'c2', text: body.text };
}
export async function replyComment(commentId, body, userId) {
    return { id: 'r1', text: body.text, parentId: commentId };
}
export async function deleteComment(commentId, userId) {
    return;
}