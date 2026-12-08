#include <iostream>
#include <deque>
#include <utility>
#include <vector>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    // {풍선 번호(1-based), 이동할 값}
    deque<pair<int, int>> dq;
    for (int i = 0; i < n; ++i) {
        int val;
        cin >> val;
        dq.push_back({i + 1, val});
    }

    vector<int> result;
    result.reserve(n);

    while (!dq.empty()) {
        auto [idx, move] = dq.front();
        dq.pop_front();
        result.push_back(idx);

        if (dq.empty()) break;

        if (move > 0) {
            for (int i = 0; i < move - 1; ++i) {
                dq.push_back(dq.front());
                dq.pop_front();
            }
        } else {
            for (int i = 0; i < -move; ++i) {
                dq.push_front(dq.back());
                dq.pop_back();
            }
        }
    }

    for (int i = 0; i < static_cast<int>(result.size()); ++i) {
        if (i > 0) cout << ' ';
        cout << result[i];
    }
    cout << '\n';

    return 0;
}